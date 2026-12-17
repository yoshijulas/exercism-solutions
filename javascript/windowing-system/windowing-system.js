// @ts-check

/**
 * Implement the classes etc. that are needed to solve the
 * exercise in this file. Do not forget to export the entities
 * you defined so they are available for the tests.
 */

export class Size {
	constructor(width = 80, height = 60) {
		this.width = width;
		this.height = height;
	}

	resize(newWidth, newHeight) {
		this.width = newWidth;
		this.height = newHeight;
	}
}

export class Position {
	constructor(x = 0, y = 0) {
		this.x = x;
		this.y = y;
	}

	move(newX, newY) {
		this.x = newX;
		this.y = newY;
	}
}

export class ProgramWindow {
	constructor() {
		this.screenSize = new Size(800, 600);
		this.size = new Size();
		this.position = new Position();
	}

	resize(newSize) {
		const { width, height } = newSize;
		const maxAllowedWidth = this.screenSize.width - this.position.x;
		const maxAllowedHeight = this.screenSize.height - this.position.y;
		this.size = new Size(
			Math.min(Math.max(width, 1), maxAllowedWidth),
			Math.min(Math.max(height, 1), maxAllowedHeight),
		);
	}

	move(newPosition) {
		const { x, y } = newPosition;
		const maxAllowedX = this.screenSize.width - this.size.width;
		const maxAllowedY = this.screenSize.height - this.size.height;
		this.position = new Position(
			Math.min(Math.max(x, 0), maxAllowedX),
			Math.min(Math.max(y, 0), maxAllowedY),
		);
	}
}

export function changeWindow(programWindow) {
	programWindow.resize(new Size(400, 300));
	programWindow.move(new Position(100, 150));

	return programWindow;
}
