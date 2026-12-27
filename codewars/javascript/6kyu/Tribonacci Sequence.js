function tribonacci(signature, n) {
  if (n <= signature.length) return signature.slice(0, n);

  while (signature.length < n) {
    signature.push(
      signature[signature.length - 1] +
        signature[signature.length - 2] +
        signature[signature.length - 3],
    );
  }

  return signature;
}
