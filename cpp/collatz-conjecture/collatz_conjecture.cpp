#include "collatz_conjecture.h"

#include <iostream>

namespace collatz_conjecture {
long steps(long i) {
	if (i == 1) {
		return 0;
	}
	if (i <= 0) {
		throw std::domain_error("too small");
	}

	int steeps = 0;
	while (i != 1) {
		if (i % 2 == 0) {
			i /= 2;
		} else {
			i = (i * 3) + 1;
		}
		steeps += 1;
	}

	return steeps;
}

} // namespace collatz_conjecture
