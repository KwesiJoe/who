import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    //options
    logger: ['log', 'error', 'warn', 'debug', 'verbose'],
  });

  // Swagger setup
  const swaggerConfig = new DocumentBuilder()
    .setTitle('Some Auth System API')
    .setDescription('Authentication system')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const documentFactory = () => SwaggerModule.createDocument(
    app,
    swaggerConfig);

  SwaggerModule.setup('docs', app, documentFactory);


  app.useGlobalPipes(new ValidationPipe());

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
