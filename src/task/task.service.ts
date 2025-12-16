import { Injectable } from '@nestjs/common';
import { Task } from '@prisma/client';
import { CreateTaskDto } from 'src/dtos/CreateTask.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class TaskService {

    constructor(private readonly _prismaService: PrismaService) {}

    findAll() {
        return this._prismaService.task.findMany();
    }

    findOne(id: number) {
        return this._prismaService.task.findUnique({where: {id}})
    }

    create(task: CreateTaskDto): Promise<Task> {
        return this._prismaService.task.create({ data: task });
    }

    update(id: number, task: CreateTaskDto): Promise<Task> {
        return this._prismaService.task.update({
            where: { id },
            data: task,
        });
    }

    delete(id: number): Promise<Task> {
        return this._prismaService.task.delete({ where: { id } });
    }

}
