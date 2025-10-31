import {
  Controller,
  Get,
  Query,
  Param,
  Post,
  Body,
  Put,
  Delete,
  HttpCode,
  HttpStatus,
  NotFoundException,
  ParseUUIDPipe,
  ValidationPipe,
  UseGuards,
} from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProfilesService } from './profiles.service';
import type { UUID } from 'crypto';
import { ProfilesGuard } from './profiles.guard';

@Controller('profiles')
export class ProfilesController {
  constructor(private profileService: ProfilesService) {}
  // GET /profiles
  /* Challenge:
    1. Create a route to handle GET requests to our /profiles endpoint
    2. It should return an empty array
  */
  @Get()
  findAll(@Query('age') age: string, @Query('location') location: string) {
    return this.profileService.findAll();
  }

  // GET /profiles/:id
  /* Challenge:
    1. Set up the route for returning a single profile
    2. It should take an ID param and return an object with that ID
  */
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: UUID) {
    try {
      return this.profileService.findOne(id);
    } catch (error) {
      throw new NotFoundException(error.message);
    }
  }

  // POST /profiles
  /* Challenge:
    1. Create a DTO File for our create route's body. Hook that up in the controller.
    2. The class should have 2 fields (name & description) which are both strings
    3. Return the body we're receiving back to the client
  */
  @Post()
  create(@Body(new ValidationPipe()) createProfileDto: CreateProfileDto) {
    return this.profileService.create(createProfileDto);
  }

  // PUT /profiles/:id
  /* 
  Challenge:
    1. Create a class named UpdateProfileDto in update-profile.dto.ts with both name and description as strings, and export that class.
    2. Create a route in profiles.controller.ts to handle a PUT request. It should take in an ID as a param, and a body with a name and description. Then, return an object with the id, name, and description as a response.
  */
  @Put(':id')
  update(
    @Param('id', ParseUUIDPipe) id: UUID,
    @Body(new ValidationPipe()) updateProfileDto: UpdateProfileDto,
  ) {
    return this.profileService.update(id, updateProfileDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @UseGuards(ProfilesGuard)
  delete(@Param('id', ParseUUIDPipe) id: UUID) {
    return this.profileService.delete(id);
  }
}
