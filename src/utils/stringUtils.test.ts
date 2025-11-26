import { describe, it, expect } from 'vitest';
import { 
  truncateText, 
  escapeHtml, 
  unescapeHtml, 
  camelToSnake, 
  snakeToCamel,
  generateRandomString,
  capitalize,
  isEmptyString,
  formatFileSize,
  extractDomain
} from './stringUtils';

describe('stringUtils', () => {
  it('truncateText 应该在文本长度小于最大长度时返回原文', () => {
    expect(truncateText('Hello', 10)).toBe('Hello');
  });

  it('truncateText 应该在文本长度大于最大长度时截断文本', () => {
    expect(truncateText('Hello World', 8)).toBe('Hello...');
  });

  it('escapeHtml 应该正确转义HTML特殊字符', () => {
    expect(escapeHtml('<script>alert("XSS")</script> & "quotes"')).toBe('&lt;script&gt;alert(&quot;XSS&quot;)&lt;/script&gt; &amp; &quot;quotes&quot;');
  });

  it('unescapeHtml 应该正确解析HTML实体', () => {
    expect(unescapeHtml('&lt;script&gt;alert(&quot;XSS&quot;)&lt;/script&gt;')).toBe('<script>alert("XSS")</script>');
  });

  it('camelToSnake 应该正确转换驼峰命名到下划线命名', () => {
    expect(camelToSnake('camelCase')).toBe('camel_case');
    expect(camelToSnake('helloWorld')).toBe('hello_world');
  });

  it('snakeToCamel 应该正确转换下划线命名到驼峰命名', () => {
    expect(snakeToCamel('snake_case')).toBe('snakeCase');
    expect(snakeToCamel('hello_world')).toBe('helloWorld');
  });

  it('generateRandomString 应该生成指定长度的随机字符串', () => {
    expect(generateRandomString(10).length).toBe(10);
  });

  it('capitalize 应该将首字母大写', () => {
    expect(capitalize('hello')).toBe('Hello');
    expect(capitalize('world')).toBe('World');
  });

  it('isEmptyString 应该正确识别空字符串', () => {
    expect(isEmptyString('')).toBe(true);
    expect(isEmptyString('   ')).toBe(true);
    expect(isEmptyString(null as any)).toBe(true);
    expect(isEmptyString(undefined as any)).toBe(true);
    expect(isEmptyString('hello')).toBe(false);
  });

  it('formatFileSize 应该正确格式化文件大小', () => {
    expect(formatFileSize(0)).toBe('0 Bytes');
    expect(formatFileSize(1024)).toBe('1 KB');
    expect(formatFileSize(1048576)).toBe('1 MB');
  });

  it('extractDomain 应该正确提取URL中的域名', () => {
    expect(extractDomain('https://www.example.com/path')).toBe('www.example.com');
    expect(extractDomain('http://example.org')).toBe('example.org');
  });
});
