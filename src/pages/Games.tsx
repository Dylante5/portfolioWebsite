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

const games: Game[] = [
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
];

export default function AppGames() {
    useDocumentMeta({
        title: "Games | Dylan Everett",
        description: "Play Spine and Pathfinder, two daily word games by Dylan Everett.",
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
                    <p>Daily puzzles I built, with a new one to play every day.</p>
                </div>
            </section>
            <section className="relative grid gap-4 md:grid-cols-2">
                {games.map((game) => (
                    <Card
                        key={game.title}
                        className="relative overflow-hidden rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))]
                            shadow-md hover:shadow-lg dark:shadow-[0_0_12px_rgba(255,255,255,0.2)]"
                    >
                        <div className="flex-1 space-y-2">
                            <h2 className="text-xl font-semibold">{game.title}</h2>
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
            </section>
        </div>
    );
}
