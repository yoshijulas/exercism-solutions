#include "reverse_string.h"

namespace reverse_string {
std::string reverse_string(const std::string &input) {
	std::string result;
	for (auto it = input.rbegin(); it != input.rend(); ++it) {
		result += *it;
	}
	return result;
}
}  // namespace reverse_string
