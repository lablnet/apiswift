export const COMMON_HEADERS = [
  'Accept',
  'Accept-Charset',
  'Accept-Encoding',
  'Accept-Language',
  'Authorization',
  'Cache-Control',
  'Content-Type',
  'Cookie',
  'Host',
  'Origin',
  'Referer',
  'User-Agent',
  'X-Requested-With',
  'X-Forwarded-For',
  'X-Api-Key'
];

export const COMMON_HEADER_VALUES: Record<string, string[]> = {
  'Accept': ['application/json', 'text/html', 'text/plain', '*/*'],
  'Content-Type': ['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data', 'text/plain'],
  'Authorization': ['Bearer ', 'Basic ']
};
