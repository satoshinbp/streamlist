import TrendingMoviesThisWeek from "@/components/trending-movies-this-week.tsx";
import TrendingMoviesToday from "@/components/trending-movies-today.tsx";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs.tsx";

export default function Home() {
  return (
    <div className="flex flex-col gap-4">
      <h1>Trending</h1>

      <Tabs defaultValue="day">
        <TabsList>
          <TabsTrigger value="day">Today</TabsTrigger>
          <TabsTrigger value="week">This Week</TabsTrigger>
        </TabsList>
        <TabsContent value="day">
          <TrendingMoviesToday />
        </TabsContent>
        <TabsContent value="week">
          <TrendingMoviesThisWeek />
        </TabsContent>
      </Tabs>
    </div>
  );
}
