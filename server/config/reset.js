
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'


dotenv.config();
import { pool } from './database.js'
const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)


const createTravelDestination = async () => {
    const createTableQuery = `
        DROP TABLE IF EXISTS travelDestinations;

        CREATE TABLE IF NOT EXISTS travelDestinations (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            country VARCHAR(255) NOT NULL,
            description VARCHAR(255) NOT NULL,
            slug VARCHAR(255) NOT NULL,
            image VARCHAR(255) NOT NULL,
            rating VARCHAR(255)

        );

        `
    try {
        await pool.query(createTableQuery)
        console.log('TABLE CREATED')
    } catch (err) {
        console.error("ERROR occured", err)
    }
}

const seedTravelTable = async () => { // Table to start in our data table
    try {        
        await createTravelDestination();
        await pool.query(
          `INSERT INTO travelDestinations (name, country, description, slug, image, rating)
           VALUES ('Cairo', 'Egypt', 'Ancient pyramids and Nile River', 'cairo', '/images/cairo.jpg', '5/5');`
        );
        console.log('✅ Cairo added successfully');
    
        await pool.query(
          `INSERT INTO travelDestinations (name, country, description, slug, image, rating)
           VALUES ('Santorini', 'Greece', 'Famous for its stunning sunsets, white-washed buildings, and blue-domed churches.', 'santorini', '/images/santorini.jpg', '5/5');`
        );
        console.log('✅ Santorini added successfully');
    
        await pool.query(
          `INSERT INTO travelDestinations (name, country, description, slug, image, rating)
           VALUES ('Kyoto', 'Japan', 'Known for its beautiful temples, traditional tea houses, and cherry blossom season.', 'kyoto', '/images/kyoto.jpg', '3/5');`
        );
        console.log('✅ Kyoto added successfully');
    
        await pool.query(
          `INSERT INTO travelDestinations (name, country, description, slug, image, rating)
           VALUES ('Banff', 'Canada', 'Nestled in the Canadian Rockies, Banff offers breathtaking mountain landscapes and outdoor adventures.', 'banff', '/images/banff.jpg', '2/5');`
        );
        console.log('✅ Banff added successfully');
    
        await pool.query(
          `INSERT INTO travelDestinations (name, country, description, slug, image, rating)
           VALUES ('Machu Picchu', 'Peru', 'Ancient Incan city high in the Andes mountains, a must-visit for history and hiking enthusiasts.', 'machu-picchu', '/images/machu.webp', '4/5');`
        );
        console.log('✅ Machu Picchu added successfully');
    
        await pool.query(
          `INSERT INTO travelDestinations (name, country, description, slug, image, rating)
           VALUES ('Bali', 'Indonesia', 'Tropical paradise with beaches, rice terraces, and vibrant cultural experiences.', 'bali', '/images/bali.jpeg', '5/5');`
        );
        console.log('✅ Bali added successfully');
    
      }  catch(err) {
            console.error('Failed to add into Database')
    }
}
        


seedTravelTable()