// PLANTED for TDL-358: syntax newer than ES2022.
export const letters = /[\p{L}--[a-z]]/v;
import data from './data.json' with { type: 'json' };
export default data;
