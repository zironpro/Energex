export const HOME_FAQ_COUNT = 15;

export const getFaqs = (t: (key: string) => string) =>
	Array.from({ length: HOME_FAQ_COUNT }, (_, index) => ({
		id: `item-${index}`,
		question: t(`items.q${index}.question`),
		answer: t(`items.q${index}.answer`),
	}));
