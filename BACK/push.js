const webPush = require('web-push');
require('dotenv').config();

const vapidKeys = {
    publicKey: process.env.VAPID_PUBLIC_KEY,
    privateKey: process.env.VAPID_PRIVATE_KEY
  };


webPush.setVapidDetails(
  'mailto:tucorreo@gmail.com',
  vapidKeys.publicKey,
  vapidKeys.privateKey
);

module.exports = webPush;