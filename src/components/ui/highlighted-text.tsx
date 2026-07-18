const meaningfulPhrases = [
  'професійний ринок',
  'відповідальність виробника',
  'відповідальність бізнесу',
  'управління відходами',
  'Аналітичний центр',
  'Професійна спільнота',
  'Стратегічні напрями',
  'Робочі групи',
  'Переваги членства',
  'Програма дня',
  'Ключова інформація',
  'учасники UWMA',
  'учасники асоціації',
  'команда UWMA',
  'секретаріат UWMA',
  'системи',
  'місія',
  'асоціація',
  'галузь',
  'ринок',
  'події',
  'документи',
  'контакти',
  'аналітика',
  'партнерство',
  'законодавство',
  'EPR',
  'ESG',
  'UWMA',
];

type HighlightedTextProps = {
  text: string;
  variant?: 'underline' | 'marker' | 'gradient';
};

function findPhrase(text: string) {
  const normalized = text.toLocaleLowerCase('uk');
  const phrase = meaningfulPhrases.find((candidate) =>
    normalized.includes(candidate.toLocaleLowerCase('uk')),
  );

  if (phrase) {
    const start = normalized.indexOf(phrase.toLocaleLowerCase('uk'));
    return { start, end: start + phrase.length };
  }

  const matches = [...text.matchAll(/[\p{L}\p{N}’'-]+/gu)];
  const fallback = matches.at(-1);
  if (!fallback || fallback.index === undefined) return null;

  return { start: fallback.index, end: fallback.index + fallback[0].length };
}

export function HighlightedText({ text, variant }: HighlightedTextProps) {
  const match = findPhrase(text);
  if (!match) return text;

  const variants = ['underline', 'marker', 'gradient'] as const;
  const resolvedVariant =
    variant ??
    variants[Array.from(text).reduce((sum, character) => sum + character.codePointAt(0)!, 0) % 3];

  return (
    <>
      {text.slice(0, match.start)}
      <span className="heading-highlight" data-variant={resolvedVariant}>
        {text.slice(match.start, match.end)}
      </span>
      {text.slice(match.end)}
    </>
  );
}
