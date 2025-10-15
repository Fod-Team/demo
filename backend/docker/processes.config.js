// PM2 config file to run the app in production mode.
// name of this file ends with config.js

module.exports = {
  apps: [{
    name: "fodubu-pi-backend",
    script: "/usr/src/fodubu-pi-backend/build/ecosystem.config.js",
    exec_mode: "cluster",
    instances: 4,
  }]
}
