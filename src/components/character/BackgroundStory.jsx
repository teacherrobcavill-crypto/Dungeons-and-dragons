import Input, { Textarea } from '../common/Input';
import { getBackgroundImage } from '../../data/assets';

const BACKGROUND_TEMPLATES = [
    { id: 'soldier', name: 'Soldier', template: 'You served in the army of [Kingdom], fighting in the great war against [Enemy]. The horrors you witnessed forged your resolve...' },
    { id: 'sage', name: 'Sage', template: 'Years spent in the great library of [Academy] taught you much, but a forbidden discovery forced you to seek answers in the field...' },
    { id: 'criminal', name: 'Criminal', template: 'You spent years running jobs in the shadowed alleys of [City] before a heist gone wrong forced you to disappear...' },
    { id: 'acolyte', name: 'Acolyte', template: 'Raised within the candlelit halls of [Temple], you were sent forth with sacred vows to confront a rising darkness...' },
    { id: 'folk-hero', name: 'Folk Hero', template: 'You stood up to a tyrant or monster threatening your humble village of [Village], earning the gratitude of the common folk...' },
    { id: 'noble', name: 'Noble', template: 'Born into a wealthy family of [Region], you were raised with privilege but yearned for real glory beyond courtly intrigue...' },
    { id: 'outlander', name: 'Outlander', template: 'Growing up far from civilization in the untamed wilds of [Wilderness], you learned to read the tracks of beasts and storms...' },
    { id: 'urchin', name: 'Urchin', template: 'Abandoned at a young age, you grew up on the rain-slicked streets of [City], learning to survive by your wits and quick fingers...' },
    { id: 'entertainer', name: 'Entertainer', template: 'You traveled from tavern to royal court with a wandering troupe, captivating crowds while gathering secrets along the road...' },
    { id: 'charlatan', name: 'Charlatan', template: 'With a silver tongue, forged seals, and a deck of marked cards, you outsmarted the greedy until one mark proved too dangerous...' }
];

export default function BackgroundStory({
    name = '',
    background = '',
    onNameChange,
    onBackgroundChange
}) {
    const safeBackground = background || '';
    const updateBackground = onBackgroundChange || (() => {});
    const updateName = onNameChange || (() => {});

    return (
        <div className="animate-fade-in space-y-6">
            <div>
                <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-1.5 flex items-center gap-2">
                    <span>📖</span>
                    <span>Hero's Identity & Background</span>
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                    Tell us about your hero's origins. Where do they come from, and what drives them into the dangerous depths?
                </p>
            </div>

            {/* Character Name Input */}
            <Input
                label="Character Name"
                placeholder="e.g. Sir Kaelen, Lyra Shadowdancer, Morgran Battlehammer..."
                value={name || ''}
                onChange={(e) => updateName(e.target.value)}
            />

            <Textarea
                label="Your Story & Motivations"
                placeholder="Write your character's backstory here..."
                value={safeBackground}
                onChange={(e) => updateBackground(e.target.value)}
                rows={6}
            />

            <div className="mt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                    Need inspiration? Try an origin hook:
                </p>
                <div className="grid sm:grid-cols-2 gap-2.5">
                    {BACKGROUND_TEMPLATES.map((tmpl) => {
                        const bgImg = getBackgroundImage(tmpl.id);
                        return (
                            <button
                                key={tmpl.id}
                                type="button"
                                onClick={() => updateBackground(tmpl.template)}
                                className="group flex items-start gap-3 p-3 rounded-xl border border-gray-200 dark:border-slate-700 hover:border-amber-400 dark:hover:border-amber-500 bg-white dark:bg-slate-800 text-left transition-all cursor-pointer"
                            >
                                {bgImg && (
                                    <img
                                        src={bgImg}
                                        alt={tmpl.name}
                                        className="w-12 h-12 rounded-lg object-cover border border-amber-400/30 shrink-0 group-hover:scale-105 transition-transform duration-300"
                                        loading="lazy"
                                    />
                                )}
                                <div className="min-w-0">
                                    <h4 className="font-bold text-xs text-gray-900 dark:text-white mb-0.5">
                                        {tmpl.name}
                                    </h4>
                                    <p className="text-[11px] text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed">
                                        {tmpl.template}
                                    </p>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>

            {safeBackground.length > 50 && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                    <span>✓</span>
                    <span>Compelling backstory recorded ({safeBackground.length} characters)</span>
                </div>
            )}
        </div>
    );
}
