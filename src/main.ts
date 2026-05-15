import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();
  app.setGlobalPrefix('/api');
  app.useGlobalPipes(new ValidationPipe());

  const swaggerConfig = new DocumentBuilder().setVersion('1.0').build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('/api/docs', app, document);

  const logger = app.get(Logger);

  await app.listen(process.env.PORT, () => {
    logger.log(`
      ################################################
      ☕️  Server listening on port: ${process.env.PORT || 4000}
      🍀 Swagger: http://localhost:${process.env.PORT || 4000}/api/docs
      ################################################
    `);
  });
}
bootstrap();
