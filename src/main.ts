import { ClassSerializerInterceptor } from '@nestjs/common';
import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import { buildValidationPipe } from './common/pipes/validation.pipe';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Every endpoint lives under /api/v1 (Lab 05, Part B).
  app.setGlobalPrefix('api/v1');

  app.useGlobalPipes(buildValidationPipe()); // input validation
  app.useGlobalFilters(new AllExceptionsFilter()); // Standard Error Response
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector))); // hides password hashes

  app.enableCors();

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Server running on http://localhost:${port}/api/v1`);
}
bootstrap();
