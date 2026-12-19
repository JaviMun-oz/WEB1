import { browse } from "@/lib/catalogue";
import { failure, invalid, parameters } from "@/server/api";
export function GET(request: Request) {
  try {
    const params = parameters(request);
    const scope = params.get("scope") ?? "all";
    if (scope !== "all" && scope !== "mainline" && scope !== "spinoffs")
      return invalid("Invalid scope.");
    params.delete("scope");
    const { results, values } = browse(scope, Object.fromEntries(params));
    for (const [key, value] of params) {
      if (!Object.hasOwn(values, key) || values[key] !== value)
        invalid("Invalid filter: " + key);
    }
    return Response.json({ count: results.length, games: results });
  } catch (error) {
    return failure(error);
  }
}
