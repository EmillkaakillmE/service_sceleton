import { methodReturn } from './index';

export async function test(msg: string): Promise<methodReturn> {
  try {
    console.log('asdasda');
    return {
      code: 200,
    };
  } catch (error) {
    return {
      code: 500,
      message: error,
    };
  }
}
