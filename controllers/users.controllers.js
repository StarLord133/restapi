import { pool } from "../utils/db.js"
import CryptoJS from "crypto-js"

export const getUsers = async (req, res) => {
    const texto = "SELECT * FROM users"
    const result = await pool.query(texto)
    res.json(result.rows)
}

export const postUser = async (req, res) => {
    const { name, username, password, points } = req.body
    const passwordHash = CryptoJS.SHA256(password).toString()
    const texto = "INSERT INTO users (name, username, password, points) VALUES ($1, $2, $3, $4) returning *"
    const values = [name, username, passwordHash, points]
    const result = await pool.query(texto, values)
    res.json(result.rows)
}

export const getUser = async (req, res) => {
    const id = req.params.id
    const texto = "SELECT * FROM users WHERE id = $1"
    const values = [id]
    const result = await pool.query(texto, values)
    res.json(result.rows)
}

export const putUser = async (req, res) => {
    const { name, username, password, points } = req.body
    const passwordHash = CryptoJS.SHA256(password).toString()
    const texto = "UPDATE users SET name = $1, username = $2, password = $3, points = $4 WHERE id = $5 returning *"
    const values = [name, username, passwordHash, points, req.params.id]
    const result = await pool.query(texto, values)
    res.json(result.rows)
}

export const deleteUser = async (req, res) => {
    const id = req.params.id
    const texto = "DELETE FROM users WHERE id = $1 returning *"
    const values = [id]
    const result = await pool.query(texto, values)
    res.json(result.rows)
}