// PM2-config voor de DEMO-omgeving (demo.smit-installatie-techniek.nl).
// Draait naast de live site, onder dezelfde gebruiker smitsite, op poort 3011.
// De live site gebruikt ecosystem.config.cjs (poort 3001) en blijft daar los van.
module.exports = {
  apps: [
    {
      name: "smit-demo",
      script: "node_modules/.bin/next",
      args: "start",
      cwd: "/var/www/smit-demo",
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      watch: false,
      max_memory_restart: "512M",
      env: {
        NODE_ENV: "production",
        PORT: 3011,
      },
      // Logs: /home/smitsite/.pm2/logs/smit-demo-{out,error}-0.log
      log_date_format: "YYYY-MM-DD HH:mm:ss",
    },
  ],
};
