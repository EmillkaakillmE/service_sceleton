export function subscribeAll(redisServer: any) {
  redisServer.pSubscribe('*', async (eventName: string, eventKey: string) => {
    console.log(eventKey);
    console.log(eventName);
  });
}
