import {NumberFormat} from '@formatjs/intl-numberformat'
import '@formatjs/intl-numberformat/locale-data/en.js'
import '@formatjs/intl-numberformat/locale-data/de.js'
import {DateTimeFormat} from '@formatjs/intl-datetimeformat'
import '@formatjs/intl-datetimeformat/locale-data/en.js'
import '@formatjs/intl-datetimeformat/locale-data/de.js'
import '@formatjs/intl-datetimeformat/add-all-tz.js'
import {PluralRules} from '@formatjs/intl-pluralrules'
import '@formatjs/intl-pluralrules/locale-data/en.js'
import '@formatjs/intl-pluralrules/locale-data/fr.js'
import '@formatjs/intl-pluralrules/locale-data/pl.js'
import {RelativeTimeFormat} from '@formatjs/intl-relativetimeformat'
import '@formatjs/intl-relativetimeformat/locale-data/en.js'
import '@formatjs/intl-relativetimeformat/locale-data/de.js'
import {ListFormat} from '@formatjs/intl-listformat'
import '@formatjs/intl-listformat/locale-data/en.js'
import {DurationFormat} from '@formatjs/intl-durationformat'
const N = globalThis.Intl, t = f => { try { return String(f()) } catch (e) { return 'ERR ' + e.name + ' ' + String(e.message).slice(0, 60) } }
const n = s => s.replace(/[\u202f\u00a0\u2009]/g, ' ')
let c = {}, tot = 0
function cmp(k, what, a, b) { tot++; const x = n(t(a)), y = n(t(b)); if (x === y || (x.startsWith('ERR ') && y.startsWith('ERR ') && x.split(' ')[1] === y.split(' ')[1])) return; c[k] = (c[k] || 0) + 1; if (c[k] <= 14) console.log(`TRY ${k} ${what} | fjs ${x} | node ${y}`) }
const nums = [0, -0, 1, -1, 0.5, 1.5, 2.5, -2.5, 0.05, 999.995, 999999, 1234.5678, 1e21, 1e-7, 123456789, NaN, Infinity, -Infinity, 12345678901234567890n, '1234567890123456789.123', '0.1e3', 1.005, 0.000123]
const opts = {}
const add = (k, l) => opts[k] = l
add('round', ['ceil', 'floor', 'expand', 'trunc', 'halfCeil', 'halfFloor', 'halfExpand', 'halfTrunc', 'halfEven'].map(roundingMode => ({roundingMode, maximumFractionDigits: 0})))
add('incr', [5, 10, 25, 50, 500].map(roundingIncrement => ({roundingIncrement, minimumFractionDigits: 2, maximumFractionDigits: 2})))
add('prio', ['auto', 'morePrecision', 'lessPrecision'].map(roundingPriority => ({roundingPriority, maximumFractionDigits: 1, minimumFractionDigits: 1, maximumSignificantDigits: 3, minimumSignificantDigits: 2})))
add('sig', [{maximumSignificantDigits: 1}, {minimumSignificantDigits: 5}, {maximumSignificantDigits: 21}, {minimumIntegerDigits: 4}, {trailingZeroDisplay: 'stripIfInteger', minimumFractionDigits: 2}])
add('notation', ['scientific', 'engineering'].map(notation => ({notation})).concat(['short', 'long'].map(compactDisplay => ({notation: 'compact', compactDisplay})), [{notation: 'compact', style: 'currency', currency: 'USD'}, {notation: 'compact', maximumFractionDigits: 2}, {notation: 'compact', style: 'percent'}, {notation: 'compact', style: 'unit', unit: 'meter'}]))
add('sign', ['auto', 'always', 'never', 'exceptZero', 'negative'].map(signDisplay => ({signDisplay, maximumFractionDigits: 0})))
add('cur', ['USD', 'JPY', 'EUR', 'KWD'].flatMap(currency => ['symbol', 'code', 'name', 'narrowSymbol'].map(currencyDisplay => ({style: 'currency', currency, currencyDisplay}))).concat([{style: 'currency', currency: 'USD', currencySign: 'accounting'}, {style: 'currency', currency: 'USD', currencySign: 'accounting', signDisplay: 'always'}, {style: 'currency', currency: 'USD', maximumFractionDigits: 0}]))
add('unit', ['kilometer-per-hour', 'celsius', 'percent', 'byte', 'liter', 'mile-per-gallon', 'meter-per-day'].flatMap(unit => ['short', 'long', 'narrow'].map(unitDisplay => ({style: 'unit', unit, unitDisplay}))))
add('group', ['always', 'auto', 'min2', true, false, 'true', 'false'].map(useGrouping => ({useGrouping})))
add('pct', [{style: 'percent'}, {style: 'percent', maximumFractionDigits: 2}, {style: 'percent', signDisplay: 'exceptZero'}])
for (const loc of ['en', 'de']) for (const k in opts) for (const o of opts[k]) {
  for (const v of nums) cmp('nf-' + k, loc + JSON.stringify(o) + ' ' + (Object.is(v, -0) ? '-0' : String(v)), () => new NumberFormat(loc, o).format(v), () => new N.NumberFormat(loc, o).format(v))
  for (const v of [-1234.5, 1e6]) cmp('nfparts-' + k, loc + JSON.stringify(o) + ' ' + v, () => new NumberFormat(loc, o).formatToParts(v).map(p => p.type + ':' + p.value).join(), () => new N.NumberFormat(loc, o).formatToParts(v).map(p => p.type + ':' + p.value).join())
  for (const [a, b] of [[1, 2], [1, 1], [-3, 5], [1.2, 1.4], [999, 1e6]]) cmp('nfrange-' + k, loc + JSON.stringify(o) + ` ${a}..${b}`, () => new NumberFormat(loc, o).formatRange(a, b), () => new N.NumberFormat(loc, o).formatRange(a, b))
  cmp('nfres-' + k, loc + JSON.stringify(o), () => JSON.stringify(Object.entries(new NumberFormat(loc, o).resolvedOptions()).filter(e => e[0] != 'numberingSystem').sort()), () => JSON.stringify(Object.entries(new N.NumberFormat(loc, o).resolvedOptions()).filter(e => e[0] != 'numberingSystem').sort()))
}
const ds = [0, 1.7e12, -62198755200000, Date.UTC(2024, 1, 29, 12), Date.UTC(2023, 2, 12, 10, 30), Date.UTC(1900, 0, 1), Date.UTC(2024, 11, 31, 23, 59, 59, 987), Date.UTC(2024, 5, 1, 0, 0, 5)]
const dop = [{}, {dateStyle: 'full'}, {dateStyle: 'long', timeStyle: 'long'}, {dateStyle: 'medium', timeStyle: 'short'}, {timeStyle: 'medium'}, {timeStyle: 'full'}, {hour: 'numeric'}, {hour: '2-digit', minute: '2-digit', hour12: false}, {hour: 'numeric', minute: 'numeric', hourCycle: 'h11'}, {hour: 'numeric', minute: 'numeric', hourCycle: 'h24'}, {hour: 'numeric', minute: 'numeric', hourCycle: 'h23'}, {minute: '2-digit', second: '2-digit'}, {second: 'numeric', fractionalSecondDigits: 3}, {year: 'numeric', era: 'short'}, {year: '2-digit', month: 'numeric'}, {month: 'long'}, {month: 'long', day: 'numeric'}, {month: 'short', year: 'numeric'}, {weekday: 'long'}, {weekday: 'short', hour: 'numeric'}, {weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit'}, {year: 'numeric', month: '2-digit', day: '2-digit'}, {hour: 'numeric', dayPeriod: 'short'}, {dayPeriod: 'long'}, {hour: 'numeric', timeZoneName: 'short'}, {hour: 'numeric', timeZoneName: 'longOffset'}, {hour: 'numeric', timeZoneName: 'shortOffset'}, {year: 'numeric', month: 'long', day: 'numeric', timeZoneName: 'long'}]
for (const loc of ['en', 'de']) for (const timeZone of ['UTC', 'America/New_York', 'Asia/Kolkata', 'Australia/Lord_Howe', '+05:30']) for (const o0 of dop) { const o = {...o0, timeZone}
  for (const d of ds) cmp('dtf', loc + JSON.stringify(o) + ' ' + new Date(d).toISOString(), () => new DateTimeFormat(loc, o).format(d), () => new N.DateTimeFormat(loc, o).format(d))
  for (const [a, b] of [[ds[1], ds[1] + 36e5], [ds[1], ds[1] + 864e5 * 3], [ds[1], ds[1] + 864e5 * 500], [ds[1], ds[1]]]) cmp('dtfrange', loc + JSON.stringify(o) + ` +${b - a}`, () => new DateTimeFormat(loc, o).formatRange(a, b), () => new N.DateTimeFormat(loc, o).formatRange(a, b))
}
for (const loc of ['en', 'fr', 'pl']) for (const o of [{}, {type: 'ordinal'}, {minimumFractionDigits: 1}, {maximumSignificantDigits: 1}, {notation: 'compact'}]) for (const v of nums.concat([2, 3, 11, 12, 13, 21, 22, 23, 101, 1e6, 2e6]).filter(v => typeof v == 'number')) { cmp('plural', loc + JSON.stringify(o) + ' ' + v, () => new PluralRules(loc, o).select(v), () => new N.PluralRules(loc, o).select(v)); cmp('pluralrange', loc + JSON.stringify(o) + ' 0..' + v, () => new PluralRules(loc, o).selectRange(0, v), () => new N.PluralRules(loc, o).selectRange(0, v)) }
for (const loc of ['en', 'de']) for (const numeric of ['auto', 'always']) for (const style of ['long', 'short', 'narrow']) for (const u of ['second', 'minute', 'hour', 'day', 'weeks', 'month', 'quarter', 'years']) for (const v of [0, -0, 1, -1, 2, -2, 1.5, -1234.5, 1e6, NaN]) cmp('rtf', `${loc} ${numeric} ${style} ${u} ${Object.is(v, -0) ? '-0' : v}`, () => new RelativeTimeFormat(loc, {numeric, style}).formatToParts(v, u).map(p => p.type + ':' + p.value + (p.unit || '')).join('|'), () => new N.RelativeTimeFormat(loc, {numeric, style}).formatToParts(v, u).map(p => p.type + ':' + p.value + (p.unit || '')).join('|'))
for (const type of ['conjunction', 'disjunction', 'unit']) for (const style of ['long', 'short', 'narrow']) for (const l of [[], ['a'], ['a', 'b'], ['a', 'b', 'c'], ['{0}', '{1}', 'x', 'y'], [''], 'xyz', [1], undefined]) cmp('list', `${type} ${style} ${JSON.stringify(l)}`, () => new ListFormat('en', {type, style}).format(l), () => new N.ListFormat('en', {type, style}).format(l))
if (N.DurationFormat) for (const style of ['long', 'short', 'narrow', 'digital']) for (const o of [{}, {hours: '2-digit'}, {minutes: 'numeric'}, {hours: 'numeric'}, {seconds: 'numeric', fractionalDigits: 2}, {milliseconds: 'numeric'}, {secondsDisplay: 'always'}, {hoursDisplay: 'auto'}, {fractionalDigits: 3}, {yearsDisplay: 'always'}, {microseconds: 'numeric', milliseconds: 'numeric'}]) for (const d of [{hours: 1, minutes: 2, seconds: 3}, {hours: 1, seconds: 3}, {years: 1, months: 2, weeks: 3, days: 4}, {seconds: 3, milliseconds: 456, microseconds: 789, nanoseconds: 12}, {hours: -1, minutes: -30}, {minutes: 5}, {hours: 1000}, {}, {hours: 1, minutes: -1}, {milliseconds: 1500}, {seconds: 59, milliseconds: 1999}, {hours: 0, minutes: 0, seconds: -1}, {days: 1, hours: 2}, {hours: 1.5}, {milliseconds: -5}]) cmp('dur', `${style} ${JSON.stringify(o)} ${JSON.stringify(d)}`, () => new DurationFormat('en', {style, ...o}).format(d), () => new N.DurationFormat('en', {style, ...o}).format(d))
console.log('TRY total', tot, JSON.stringify(c), 'node', process.version, process.versions.icu, process.versions.cldr)
