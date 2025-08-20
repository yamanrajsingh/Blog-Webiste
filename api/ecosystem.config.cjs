module.exports = {
  apps: [
    {
      script: "index.js",
      watch: ".",
      name: "Shubham",
      // env_file: "./.env",

      env: {
        MONGO:
          "mongodb+srv://shubham:admin@mern-blog.fvd1x90.mongodb.net/?retryWrites=true&w=majority&appName=mern-blog",
        PORT: 3000,

        JWT_SECRET: "shubham",
      },
    } /* ,
    {
      script: "./service-worker/",
      watch: ["./service-worker"],
    }, */,
  ],

  deploy: {
    production: {
      user: "SSH_USERNAME",
      host: "SSH_HOSTMACHINE",
      ref: "origin/master",
      repo: "GIT_REPOSITORY",
      path: "DESTINATION_PATH",
      "pre-deploy-local": "",
      "post-deploy":
        "npm install && pm2 reload ecosystem.config.js --env production",
      "pre-setup": "",
    },
  },
};
