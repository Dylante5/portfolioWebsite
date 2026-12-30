import { Badge, Button, Card } from "flowbite-react";
import { HiExternalLink } from "react-icons/hi";
import useDocumentMeta from "../hooks/useDocumentMeta";

type Game = {
    title: string;
    tagline: string;
    description: string;
    href: string;
    tags: string[];
};

type Genre = {
    id: string;
    name: string;
    blurb: string;
    games: Game[];
};

const genres: Genre[] = [
    {
        id: "word-puzzles",
        name: "Word puzzles",
        blurb: "Daily games about words and how they connect.",
        games: [
            {
                title: "Spine",
                tagline: "The daily trivia and word puzzle",
                description:
                    "Answer five trivia questions. The yellow column through the answers spells a hidden theme word. A new Spine every day.",
                href: "https://dailyspine.app",
                tags: ["Daily", "Trivia", "Word puzzle"],
            },
            {
                title: "Pathfinder",
                tagline: "The daily word trail",
                description:
                    "Get from today's start word to the target in six associations or fewer. The road less traveled scores more.",
                href: "https://dailypathfinder.app",
                tags: ["Daily", "Word association"],
            },
        ],
    },
    {
        id: "sports-trivia",
        name: "Sports trivia",
        blurb: "Put your sports knowledge to the test.",
        games: [
            {
                title: "Fake Stat",
                tagline: "The daily basketball stat game",
                description: "Five wild basketball stats a day. Four are true. One is made up. Find the fake.",
                href: "https://www.fakestat.app",
                tags: ["Daily", "Basketball", "Trivia"],
            },
        ],
    },
    {
        id: "idle-tycoon",
        name: "Idle and tycoon",
        blurb: "Start small, keep building, come back richer.",
        games: [
            {
                title: "Homelab Tycoon",
                tagline: "One dusty old PC. See how far it gets.",
                description:
                    "Fix up an old PC, buy hardware and run services that earn money. Grow it into a data center, a factory, a moon base and beyond.",
                href: "https://www.playhomelab.app",
                tags: ["Idle", "Clicker", "Tycoon"],
            },
        ],
    },
];

export default function AppGames() {
    useDocumentMeta({
        title: "Games | Dylan Everett",
        description: "Games by Dylan Everett: daily word puzzles, basketball trivia and an idle tycoon game.",
        // canonical: "https://dylanteverett.com/", // TODO: Add canonical URL
    });

    return (
        <div className="mx-auto w-full max-w-6xl md:max-w-7xl space-y-10 my-12 md:my-6 px-6 md:px-0 ">
            <div className="pointer-events-none absolute -inset-6 bg-[url('/pattern-light.svg')]
                dark:bg-[url('/pattern-dark.svg')] opacity-[0.06] dark:opacity-[0.1] w-full" />
            <section className="relative overflow-hidden rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))]
                p-6 shadow-md dark:shadow-[0_0_12px_rgba(255,255,255,0.2)] md:p-10">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-6">
                    <h1 className="text-2xl font-bold">Games</h1>
                    <p>Games I built, from daily puzzles to an idle tycoon.</p>
                </div>
            </section>
            <div className="relative grid gap-x-4 gap-y-10 md:grid-cols-2">
                {genres.map((genre) => {
                    const wide = genre.games.length > 1;
                    return (
                        <section
                            key={genre.id}
                            aria-labelledby={genre.id}
                            className={`flex flex-col gap-4 ${wide ? "md:col-span-2" : ""}`}
                        >
                            <div className="space-y-1">
                                <h2 id={genre.id} className="text-xl font-bold">
                                    {genre.name}
                                </h2>
                                <p className="text-sm opacity-90">{genre.blurb}</p>
                            </div>
                            <div className={`grid flex-1 gap-4 ${wide ? "md:grid-cols-2" : ""}`}>
                                {genre.games.map((game) => (
                                    <Card
                                        key={game.title}
                                        className="relative overflow-hidden rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))]
                                            shadow-md hover:shadow-lg dark:shadow-[0_0_12px_rgba(255,255,255,0.2)]"
                                    >
                                        <div className="flex-1 space-y-2">
                                            <h3 className="text-xl font-semibold">{game.title}</h3>
                                            <p className="font-medium">{game.tagline}</p>
                                            <p className="text-sm opacity-90">{game.description}</p>
                                        </div>

                                        <div className="flex flex-wrap gap-2 pt-2">
                                            {game.tags.map((tag) => (
                                                <Badge key={tag} color="gray">
                                                    {tag}
                                                </Badge>
                                            ))}
                                        </div>

                                        <div className="pt-4">
                                            <Button
                                                as="a"
                                                href={game.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                color="gray"
                                                className="w-full"
                                            >
                                                Play {game.title} <HiExternalLink className="ml-2 h-5 w-5" aria-hidden="true" />
                                            </Button>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        </section>
                    );
                })}
            </div>
        </div>
    );
}
