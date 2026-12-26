export default function DifficultyBadge({ difficulty }) {
  if (!difficulty) return null;

  const variantClass = {
    Easy: 'retro-pill-easy',
    Medium: 'retro-pill-medium',
    Hard: 'retro-pill-hard',
  }[difficulty] || 'retro-pill-espresso';

  return <span className={`retro-pill ${variantClass}`}>{difficulty}</span>;
}
