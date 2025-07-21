import TrendingMoviesThisWeek from "@/components/trending-movies-this-week";
import TrendingMoviesToday from "@/components/trending-movies-today";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Home() {
  return (
    <div className="container">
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
