import { pool } from '../config/database.js'


export const getTravelSpots = async (req, res) =>  {
    try {
        const queryResults = await pool.query(`SELECT * FROM traveldestinations ORDER BY id ASC`)
        res.status(200).json(queryResults.rows)
        
    } catch (error) {
        res.status(409).json( { error: error.message } )

    }
}

export default getTravelSpots;