import { makeHandler } from './handler.ts'
Deno.serve(makeHandler((name) => Deno.env.get(name)))
