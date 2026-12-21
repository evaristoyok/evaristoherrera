// A deliberately narrow, standard 11-bit identifier arbitration model.
extern "C" int arbitrate(unsigned a, unsigned b) {
  if (a > 0x7ff || b > 0x7ff) return -1;
  if (a == b) return 0;
  return a < b ? 1 : 2;
}
