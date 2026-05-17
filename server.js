const app = require("./src/app")
const {db_connect} = require('./src/config/db_connect')
const {PORT} = require('./src/config/config')


db_connect()

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})


