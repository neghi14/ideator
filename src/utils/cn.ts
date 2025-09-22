import { type ClassNameValue, twMerge } from "tailwind-merge";

export function cn(...input: ClassNameValue[]) {
    return twMerge(...input)
}