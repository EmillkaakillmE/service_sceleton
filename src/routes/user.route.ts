import express from 'express';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

import { CreateUserDto } from '../dto/create-user.dto';
import { User } from '../entities/User';
import { UpdateUserDto } from '../dto/update-user.dto';

export const userRoute = express.Router();

userRoute.get(
  '/users',
  async (
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    try {
      const [items, count] = await User.findAndCount();
      res.json({
        items,
        count,
      });
    } catch (e) {
      next(e);
    }
  }
);

userRoute.post(
  '/users',
  async (
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    try {
      const customerDto = plainToInstance(CreateUserDto, req.body, {
        excludeExtraneousValues: true,
      });

      const errors = await validate(customerDto);

      if (errors.length) {
        res.status(400).json({
          errors,
        });
      } else {
        const item = new User();
        item.first_name = customerDto.first_name;
        item.middle_name = customerDto.middle_name;
        item.last_name = customerDto.last_name;
        await item.save();

        res.json({ item });
      }
    } catch (e) {
      next(e);
    }
  }
);

userRoute.patch(
  '/users/:id',
  async (
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    try {
      const customerDto = plainToInstance(UpdateUserDto, req.body, {
        excludeExtraneousValues: true,
      });
      const errors = await validate(customerDto);

      if (errors.length) {
        res.status(400).json({
          errors,
        });
        return;
      }

      const id = Number(req.params.id);
      const item = await User.findOneBy({ id });

      if (!item) {
        res.status(404).json({
          error: `User with ID ${id} not found!`,
        });
        return;
      }

      item.first_name = customerDto.first_name;
      item.middle_name = customerDto.middle_name;
      item.last_name = customerDto.last_name;
      await item.save();

      res.json({ item });
    } catch (e) {
      next(e);
    }
  }
);

userRoute.delete(
  '/users/:id',
  async (
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    try {
      const id = Number(req.params.id);
      const item = await User.findOneBy({ id });

      if (!item) {
        res.status(404).json({
          error: `Customer with ID ${id} not found!`,
        });
        return;
      }

      await item.softRemove();

      res.json({
        message: `User with ID ${id} has been removed`,
      });
    } catch (e) {
      next(e);
    }
  }
);

userRoute.post(
  '/users/:id/recover',
  async (
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    try {
      const id = Number(req.params.id);
      const item = await User.findOne({ where: { id }, withDeleted: true });

      if (!item) {
        res.status(404).json({
          error: `Customer with ID ${id} not found!`,
        });
        return;
      }

      await item.recover();

      res.json({
        message: `User with ID ${id} has been recovered`,
        item,
      });
    } catch (e) {
      next(e);
    }
  }
);
