import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task, TaskStatus } from './entities/task.entity';
import { User, UserRole } from '../users/entities/user.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private tasksRepository: Repository<Task>,
  ) {}

  async create(createTaskData: any, user: User): Promise<Task> {
    const task = this.tasksRepository.create({
      ...createTaskData,
      user,
      userId: user.id,
    });
    return (this.tasksRepository.save(task) as any);
  }

  async findAll(user: User): Promise<Task[]> {
    if (user.role === UserRole.ADMIN) {
        return this.tasksRepository.find({ relations: ['user'] });
    }
    return this.tasksRepository.find({ where: { userId: user.id } });
  }

  async findOne(id: string, user: User): Promise<Task> {
    const task = await this.tasksRepository.findOne({ where: { id }, relations: ['user'] });
    if (!task) throw new NotFoundException(`Task with ID "${id}" not found`);
    
    // Check ownership
    if (task.userId !== user.id && user.role !== UserRole.ADMIN) {
        throw new ForbiddenException('You do not have access to this task');
    }

    return task;
  }

  async update(id: string, updateTaskData: any, user: User): Promise<Task> {
    const task = await this.findOne(id, user);
    Object.assign(task, updateTaskData);
    return (this.tasksRepository.save(task) as any);
  }

  async remove(id: string, user: User): Promise<void> {
    const task = await this.findOne(id, user); // Ensure existence and ownership
    await this.tasksRepository.remove(task);
  }
}
