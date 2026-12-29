import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { PGlite } from '@electric-sql/pglite'
test('Migration enforces data isolation, account deletion and atomic quotas', async () => {
  const db = new PGlite()
  try {
    await db.exec(`create role anon; create role authenticated; create role service_role bypassrls;
create schema auth; create table auth.users(id uuid primary key);
create schema storage; create table storage.buckets(id text primary key,name text,public boolean,file_size_limit int,allowed_mime_types text[]);`)
    await db.exec(await readFile('supabase/migrations/202612280001_learning.sql', 'utf8'))
    const one = async (sql) => (await db.query(sql)).rows[0]
    assert.equal((await one('select public from storage.buckets')).public, false)
    assert.equal(
      (
        await one(
          "select count(*)::int as n from pg_class where relrowsecurity and relnamespace='public'::regnamespace",
        )
      ).n,
      5,
    )
    const id = crypto.randomUUID()
    await db.query('insert into auth.users(id) values ($1)', [id])
    for (const role of ['anon', 'authenticated']) {
      await db.exec('set role ' + role)
      for (const table of ['accounts', 'reviews', 'entries', 'limits', 'support'])
        await assert.rejects(db.query('select * from ' + table), /permission denied/)
      await assert.rejects(db.query("select allow_request('test',1,60)"), /permission denied/)
      await assert.rejects(db.query('select learning_totals()'), /permission denied/)
      await db.exec('reset role')
    }
    await db.exec('set role service_role')
    await db.query('insert into accounts(id,progress) values($1,$2)', [
      id,
      { done: { a: 10, b: 20 }, results: [{}] },
    ])
    await db.query("insert into support(user_id,kind,msg) values($1,'Feedback','Hi')", [id])
    assert.deepEqual((await one('select learning_totals() as totals')).totals, {
      total: 1,
      completions: 2,
      attempts: 1,
    })
    for (const allowed of [true, true, false])
      assert.equal((await one("select allow_request('quota',2,60) as ok")).ok, allowed)
    await db.exec('reset role; delete from auth.users;')
    assert.equal((await one('select count(*)::int as n from support')).n, 0)
    assert.equal((await one('select count(*)::int as n from accounts')).n, 0)
  } finally {
    await db.close()
  }
})
