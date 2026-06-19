var firebase = require("firebase");

var config = {
    apiKey: process.env.FIREBASE_API_KEY,
    authDomain: process.env.FIREBASE_AUTH_DOMAIN,
    databaseURL: process.env.FIREBASE_DATABASE_URL,
    projectId: process.env.FIREBASE_PROJECT_ID,
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID
};

var missingConfigKeys = Object.keys(config).filter(function(key) {
  return !config[key];
});

if (missingConfigKeys.length) {
  throw new Error("Missing Firebase environment variables: " + missingConfigKeys.join(", "));
}

firebase.initializeApp(config);

var parseString = require('xml2js').parseString;
var https = require('https');

function xmlToJson(url, callback) {
  var req = https.get(url, function(res) {
    var xml = '';
    
    res.on('data', function(chunk) {
      xml += chunk;
    });

    res.on('error', function(e) {
      callback(e, null);
    }); 

    res.on('timeout', function(e) {
      callback(e, null);
    }); 

    res.on('end', function() {
      parseString(xml, function(err, result) {
        callback(null, result);
      });
    });
  });
}


var url = "https://noticiahoje.net/feed/";
cod = null;
var noticias;

xmlToJson(url, function(err, data) {
  if (err) {
    return console.err(err);
  } else {
    noticias = data['rss']['channel'][0]['item'];

    for (var x = 0; x < noticias.length; x++){
      console.log("------------------------------------");
      noticia = noticias[x];
      novaNoticia = {
        titulo: noticia["title"][0],
        pubDate: noticia["pubDate"][0],
        descricao: noticia["description"][0],
        guid: JSON.stringify(noticia["guid"][0]["_"]).split("p=")[1]
      }
      let newNoticia = firebase.database().ref(`noticias/${novaNoticia.guid}`);
      newNoticia.update({
        titulo: novaNoticia.titulo,
        pubDate: novaNoticia.pubDate,
        descricao : novaNoticia.descricao,
        guid: novaNoticia.guid
      });
      console.log(novaNoticia);
    }
  }
});
