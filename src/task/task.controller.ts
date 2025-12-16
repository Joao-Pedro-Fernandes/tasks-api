import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { TaskService } from './task.service';
import { CreateTaskDto } from 'src/dtos/CreateTask.dto';

@Controller('Task')
@ApiTags('Task')
export class TaskController {

    constructor(private readonly _taskService: TaskService) {}

    @Get()
    findAll() {
        return this._taskService.findAll();
    }

    @Get(':id')
    getById(@Param('id') id: number) {
        return this._taskService.findOne(id);
    }

    @Post()
    create(@Body() task: CreateTaskDto) {
        return this._taskService.create(task);
    }

    @Put(':id')
    update(@Param('id') id: number, @Body() task: CreateTaskDto) {
        return this._taskService.update(id, task);
    }

    @Delete(':id')
    delete(@Param('id') id: number) {
        return this._taskService.delete(id);
    }
}
