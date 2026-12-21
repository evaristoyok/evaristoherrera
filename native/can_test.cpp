#include <cassert>
extern "C" int arbitrate(unsigned, unsigned);
int main() {
  assert(arbitrate(0, 2047) == 1);
  assert(arbitrate(2047, 0) == 2);
  assert(arbitrate(123, 123) == 0);
  assert(arbitrate(2048, 0) == -1);
}
