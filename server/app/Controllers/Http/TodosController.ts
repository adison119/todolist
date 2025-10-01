import type { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Todo from 'App/Models/Todo'
export default class TodosController {
    // GET /todo แสดงlist ที่ต้องทำ
    public async index(ctx: HttpContextContract) {
        const todo = Todo.all()
        console.log(todo)
    return todo
    }
    // POST /create สร้างTodo
    public async create(ctx: HttpContextContract){
        const todo = new Todo()
        todo.id = crypto.randomUUID() //random id ไม่ให้ซ้ำกัน
        todo.todo_name = ctx.request.input('todo_name')
        todo.todo_description = ctx.request.input('todo_description')
        todo.status = ctx.request.input('status')
        todo.priority = ctx.request.input('priority')
        await todo.save()
        return {
            "id" : todo.id,
            "status" : 200,
            "message": "ok"
        }
        // console.log(todo.$isPersisted)
    }
    // DELETE /delete ลบรายการที่ต้องการผ่าน ID
    public async delete(ctx: HttpContextContract){
        const id = ctx.request.input('id')
        const todo = Todo.findOrFail(id)
        await (await todo).delete()
        return {
            "status" : 200,
            "message": "ok"
        }
    }
    // PUT /update แก้ไขข้อมูลผ่านID
    public async update(ctx: HttpContextContract){
        const id = ctx.request.input('id')
        const todo =await Todo.findOrFail(id)
        todo.todo_name = ctx.request.input('todo_name')
        todo.todo_description = ctx.request.input('todo_description')
        todo.status = ctx.request.input('status')
        todo.priority = ctx.request.input('priority')
        await todo.save()
        return {
            "status" : 200,
            "message": "ok"
        }
    }
    //PATCH /patch แก้ไขแค่status
    public async patch(ctx: HttpContextContract){
        const id = ctx.request.input('id')
        const todo =await Todo.findOrFail(id)
        todo.status = ctx.request.input('status')
        await todo.save()
        return {
            "status" : 200,
            "message": "ok"
        }
    }
    public async read(ctx: HttpContextContract) {
        const id = ctx.request.param('id')
        const todo =await Todo.findOrFail(id)
    return {
        'status': 'ok',
        'todo' : todo
    }
    }
}
