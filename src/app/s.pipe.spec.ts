import { SPipe } from './s.pipe';

describe('SPipe', () => {
  it('create an instance', () => {
    const pipe = new SPipe();
    expect(pipe).toBeTruthy();
  });
});
