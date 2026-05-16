import { pool } from "../utils/db.js"
import CryptoJS from "crypto-js"

export const login = async (req, res) => {

    const { username, password } = req.body
    const passwordHash = CryptoJS.SHA256(password).toString()

    const texto = "SELECT * FROM users WHERE username = $1"
    const values = [username]
    const result = await pool.query(texto, values)

    if (result.rows[0].password == passwordHash) {
        res.status(200).json({ login: true, user: result.rows[0] })
    } else {
        res.status(404).json({ login: false, user: {} })
    }
}