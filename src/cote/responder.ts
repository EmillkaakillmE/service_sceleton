import cote from 'cote';

export const responder = new cote.Responder({
  name: 'Microservice Test',
  key: 'test',
});

responder.on('test', (req, callback) => {
  console.log(req);
  callback(req, 'test');
});
