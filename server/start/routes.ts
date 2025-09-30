/*
|--------------------------------------------------------------------------
| Routes
|--------------------------------------------------------------------------
|
| This file is dedicated for defining HTTP routes. A single file is enough
| for majority of projects, however you can define routes in different
| files and just make sure to import them inside this file. For example
|
| Define routes in following two files
| ├── start/routes/cart.ts
| ├── start/routes/customer.ts
|
| and then import them inside `start/routes.ts` as follows
|
| import './routes/cart'
| import './routes/customer'
|
*/

import Route from '@ioc:Adonis/Core/Route'
import TodosController from 'App/Controllers/Http/TodosController'

Route.get('/', async () => {
  return { "นี่ฉันเองคนที่...": 'https://youtu.be/NuhHd0hOOg8?si=i_gkkvSQCduv0iSl' }
})

Route.get('/todo', async (ctx) => {
  return new TodosController().index(ctx)
})

Route.post('/create', async (ctx) => {
  return new TodosController().create(ctx)
})
Route.delete('/delete', async (ctx) => {
  return new TodosController().delete(ctx)
})
Route.put('/update', async (ctx) => {
  return new TodosController().update(ctx)
})
Route.patch('/patch', async (ctx) => {
  return new TodosController().patch(ctx)
})
Route.get('/todo/:id', async (ctx) => {
  return new TodosController().read(ctx)
})
