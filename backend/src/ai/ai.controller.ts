import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AiService } from './ai.service';
import { ParseCollectionDto } from './dto/parse-collection.dto';

@UseGuards(JwtAuthGuard, ThrottlerGuard)
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('parse-collection')
  parseCollection(@Body() dto: ParseCollectionDto) {
    return this.aiService.parseCollection(dto);
  }
}