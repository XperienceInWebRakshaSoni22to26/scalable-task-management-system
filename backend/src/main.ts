import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { writeFileSync } from 'fs';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS
  app.enableCors();

  // Validation
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));

  // Versioning
  app.setGlobalPrefix('api');
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  // Swagger Documentation
  const config = new DocumentBuilder()
    .setTitle('Task Management API')
    .setDescription('API for managing users and tasks with JWT and RBAC')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  // Add server info so exported spec points to versioned API base
  (document as any).servers = [{ url: 'http://localhost:3000/api/v1' }];
  // Persist swagger spec to backend/swagger.json for export/postman
  try {
    writeFileSync('./swagger.json', JSON.stringify(document, null, 2));
  } catch (err) {
    // ignore write errors in environments without write access
    console.warn('Could not write swagger.json', err);
  }

  SwaggerModule.setup('docs', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
