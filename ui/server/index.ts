/**
 * Command Execution Server
 * Bridges the UI with Claude Code CLI commands
 */

import express from 'express'
import cors from 'cors'
import { spawn, exec } from 'child_process'
import { WebSocketServer, WebSocket } from 'ws'
import http from 'http'

const app = express()
const PORT = 3002

app.use(cors())
app.use(express.json())

// Create HTTP server
const server = http.createServer(app)

// WebSocket server for real-time output streaming
const wss = new WebSocketServer({ server })

// Store active connections
const clients = new Set<WebSocket>()

wss.on('connection', (ws) => {
  clients.add(ws)
  console.log('Client connected')

  ws.on('close', () => {
    clients.delete(ws)
    console.log('Client disconnected')
  })
})

// Broadcast to all connected clients
function broadcast(data: object) {
  const message = JSON.stringify(data)
  clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message)
    }
  })
}

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Execute a command
app.post('/execute', async (req, res) => {
  const { command, cwd } = req.body

  if (!command) {
    return res.status(400).json({ error: 'Command is required' })
  }

  const workingDir = cwd || process.cwd()
  const commandId = Date.now().toString()

  console.log(`[${commandId}] Executing: ${command}`)
  broadcast({ type: 'command_start', commandId, command })

  try {
    // For Claude Code slash commands, we need to handle them specially
    if (command.startsWith('/')) {
      // These are Claude Code commands - execute via claude CLI
      const claudeCommand = `claude --print "${command}"`

      const child = spawn('sh', ['-c', claudeCommand], {
        cwd: workingDir,
        env: { ...process.env },
      })

      let stdout = ''
      let stderr = ''

      child.stdout.on('data', (data) => {
        const text = data.toString()
        stdout += text
        broadcast({ type: 'output', commandId, stream: 'stdout', data: text })
      })

      child.stderr.on('data', (data) => {
        const text = data.toString()
        stderr += text
        broadcast({ type: 'output', commandId, stream: 'stderr', data: text })
      })

      child.on('close', (code) => {
        broadcast({ type: 'command_end', commandId, exitCode: code })
        res.json({
          success: code === 0,
          commandId,
          exitCode: code,
          stdout,
          stderr,
        })
      })

      child.on('error', (err) => {
        broadcast({ type: 'command_error', commandId, error: err.message })
        res.status(500).json({ error: err.message, commandId })
      })
    } else {
      // Regular shell command
      exec(command, { cwd: workingDir }, (error, stdout, stderr) => {
        if (error) {
          broadcast({ type: 'command_error', commandId, error: error.message })
          return res.status(500).json({
            success: false,
            commandId,
            error: error.message,
            stdout,
            stderr,
          })
        }

        broadcast({ type: 'command_end', commandId, exitCode: 0 })
        res.json({
          success: true,
          commandId,
          exitCode: 0,
          stdout,
          stderr,
        })
      })
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    broadcast({ type: 'command_error', commandId, error: errorMessage })
    res.status(500).json({ error: errorMessage, commandId })
  }
})

// Execute Claude Code skill/command directly
app.post('/skill', async (req, res) => {
  const { skill, args, cwd } = req.body

  if (!skill) {
    return res.status(400).json({ error: 'Skill name is required' })
  }

  const workingDir = cwd || process.cwd()
  const commandId = Date.now().toString()
  const fullCommand = args ? `/${skill} ${args}` : `/${skill}`

  console.log(`[${commandId}] Running skill: ${fullCommand}`)
  broadcast({ type: 'skill_start', commandId, skill, args })

  try {
    // Execute via claude CLI
    const claudeCommand = `claude --print "${fullCommand}"`

    const child = spawn('sh', ['-c', claudeCommand], {
      cwd: workingDir,
      env: { ...process.env },
    })

    let stdout = ''
    let stderr = ''

    child.stdout.on('data', (data) => {
      const text = data.toString()
      stdout += text
      broadcast({ type: 'output', commandId, stream: 'stdout', data: text })
    })

    child.stderr.on('data', (data) => {
      const text = data.toString()
      stderr += text
      broadcast({ type: 'output', commandId, stream: 'stderr', data: text })
    })

    child.on('close', (code) => {
      broadcast({ type: 'skill_end', commandId, exitCode: code })
      res.json({
        success: code === 0,
        commandId,
        exitCode: code,
        stdout,
        stderr,
      })
    })

    child.on('error', (err) => {
      broadcast({ type: 'skill_error', commandId, error: err.message })
      res.status(500).json({ error: err.message, commandId })
    })
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    broadcast({ type: 'skill_error', commandId, error: errorMessage })
    res.status(500).json({ error: errorMessage, commandId })
  }
})

// Read file contents
app.get('/file', async (req, res) => {
  const { path } = req.query

  if (!path || typeof path !== 'string') {
    return res.status(400).json({ error: 'File path is required' })
  }

  try {
    const fs = await import('fs/promises')
    const content = await fs.readFile(path, 'utf-8')
    res.json({ success: true, content })
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    res.status(404).json({ error: errorMessage })
  }
})

// List files in directory
app.get('/files', async (req, res) => {
  const { dir } = req.query

  if (!dir || typeof dir !== 'string') {
    return res.status(400).json({ error: 'Directory path is required' })
  }

  try {
    const fs = await import('fs/promises')
    const files = await fs.readdir(dir, { withFileTypes: true })
    res.json({
      success: true,
      files: files.map((f) => ({
        name: f.name,
        isDirectory: f.isDirectory(),
      })),
    })
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    res.status(404).json({ error: errorMessage })
  }
})

server.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════════════════════════════╗
║                  HybrIQ Command Server                           ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                  ║
║  REST API:    http://localhost:${PORT}                             ║
║  WebSocket:   ws://localhost:${PORT}                               ║
║                                                                  ║
║  Endpoints:                                                      ║
║    POST /execute  - Execute shell command                        ║
║    POST /skill    - Run Claude Code skill                        ║
║    GET  /file     - Read file contents                           ║
║    GET  /files    - List directory contents                      ║
║    GET  /health   - Health check                                 ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝
  `)
})
