function FindProxyForURL(url, host) {
  // 本地地址直连
  if (
    isPlainHostName(host) ||
    shExpMatch(host, "*.local") ||
    isInNet(host, "127.0.0.0", "255.0.0.0") ||
    isInNet(host, "10.0.0.0", "255.0.0.0") ||
    isInNet(host, "192.168.0.0", "255.255.0.0")
  ) {
    return "DIRECT";
  }

  // GitHub 相关走代理，其余直连
  if (
    dnsDomainIs(host, ".github.com") ||
    dnsDomainIs(host, ".githubusercontent.com") ||
    dnsDomainIs(host, ".githubassets.com") ||
    dnsDomainIs(host, ".github.io")
  ) {
    return "PROXY 127.0.0.1:1080; DIRECT";
  }

  // 全部走代理：把下面这行改成 return "PROXY 127.0.0.1:1080; DIRECT";
  return "DIRECT";
}