import "@testing-library/jest-dom";

import { TextEncoder, TextDecoder } from "util";

if (!global.TextEncoder) {
	// @ts-expect-error - attaching to global for node test env
	global.TextEncoder = TextEncoder;
}

if (!global.TextDecoder) {
	// @ts-expect-error - attaching to global for node test env
	global.TextDecoder = TextDecoder as typeof global.TextDecoder;
}
