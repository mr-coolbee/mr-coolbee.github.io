import { initTheme } from './modules/theme.js';
import { initHeader } from './modules/header.js';
import { initCopy } from './modules/copy.js';
import { initRanges } from './modules/range.js';

export const initCommon = () => {
    initTheme();
    initHeader();
    initCopy();
    initRanges();
};
