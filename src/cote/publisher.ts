import cote from 'cote';

export const publisher = new cote.Publisher({
  name: 'Test Publisher',
  key: 'test_pub_sub',
});

publisher.publish('test_event', {
  type: 'test_event',
  data: {
    foo: 'bar',
  },
});
