#use PHP ver 8.2-fpm
FROM php:8.2-fpm

#create variable for user and uid
ARG user
ARG uid

#install dependency
# RUN apt-get update \
#     && apt-get install -y git \
#     libpng-dev \
#     libonig-dev\
#     libxml2-dev \
#     libzip-dev \
#     # default-mysql-client \
#     libgssapi-krb5-2 \
#     gnupg2 \
#     curl \
#     zip \
#     unixodbc \
#     unixodbc-dev \
#     unzip 

RUN apt-get update && apt-get install -y \
    gnupg2 \
    unixodbc \
    unixodbc-dev \
    curl \
    zip \
    unzip \
    libzip-dev \
    libxml2-dev \
    libonig-dev \
    libpng-dev \
    apt-transport-https \
    && rm -rf /var/lib/apt/lists/*

RUN pecl install sqlsrv pdo_sqlsrv
RUN docker-php-ext-enable sqlsrv pdo_sqlsrv
RUN docker-php-ext-install mbstring exif pcntl bcmath gd zip

RUN docker-php-ext-install opcache \
    && docker-php-ext-enable opcache

RUN curl https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor > microsoft.gpg \
    && install -o root -g root -m 644 microsoft.gpg /etc/apt/trusted.gpg.d/ \
    && curl https://packages.microsoft.com/config/ubuntu/22.04/prod.list > /etc/apt/sources.list.d/mssql-release.list \
    && rm microsoft.gpg

RUN apt-get clean && rm -rf /var/lib/apt/lists/*

RUN apt-get update && ACCEPT_EULA=Y apt-get install -y msodbcsql17 mssql-tools

#copy composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

RUN curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt-get install -y nodejs

#add user to www-data group
RUN useradd -u $uid -ms /bin/bash -g www-data $user

COPY . /var/www

COPY --chown=$user:www-data . /var/www

USER $user

EXPOSE 9000 5173

RUN npm install
RUN npm run build

CMD ["php-fpm"]