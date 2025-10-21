import { type Version7Options, v7 } from "uuid";

export function uuid(args?: Version7Options) {
	return v7(args);
}
