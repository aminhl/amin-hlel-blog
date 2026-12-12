import {tokenizeInline} from './inline-text';

describe('tokenizeInline', () => {
  it('returns plain text untouched', () => {
    expect(tokenizeInline('just text')).toEqual([{kind: 'text', text: 'just text'}]);
  });

  it('parses code, bold and links in order', () => {
    expect(tokenizeInline('use `X-Forwarded-For` for **real** [IPs](https://example.com) and [posts](/posts)')).toEqual([
      {kind: 'text', text: 'use '},
      {kind: 'code', text: 'X-Forwarded-For'},
      {kind: 'text', text: ' for '},
      {kind: 'bold', text: 'real'},
      {kind: 'text', text: ' '},
      {kind: 'link', text: 'IPs', href: 'https://example.com', internal: false},
      {kind: 'text', text: ' and '},
      {kind: 'link', text: 'posts', href: '/posts', internal: true},
    ]);
  });

  it('drops unsafe link targets but keeps the label', () => {
    expect(tokenizeInline('[click](javascript:alert(1))')).toEqual([
      {kind: 'text', text: 'click'},
      {kind: 'text', text: ')'},
    ]);
  });
});
