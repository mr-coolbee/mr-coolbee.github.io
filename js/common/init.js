import { initTheme } from './modules/theme.js';
import { initCopy } from './modules/copy.js';
import { initRanges } from './modules/range.js';

export const initCommon = () => {
    initTheme();
    initCopy();
    initRanges();
};
