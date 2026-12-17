proc reverse*(s: string): string =
  var reverse: string = ""
  for i in 0..<(s.len()):
    reverse.add(s[s.len() - i - 1])
  return reverse


