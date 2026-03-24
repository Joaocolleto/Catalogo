import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image } from 'react-native';

const epis = [
  {
    id: 1,
    nome: 'Capacete',
    descricao: 'Capacete de segurança com suspensão e jugular CA 36099.',
    imagem: require('./assets/images.jpg'),
  },
  {
    id: 2,
    nome: 'Luvas de Proteção',
    descricao: 'Luvas de proteção em PVC para materiais e segurança.',
    imagem: require('./assets/images (1).jpg'),
  },
  {
    id: 3,
    nome: 'Luvas de Raspa',
    descricao: 'Luvas de raspa de couro para trabalhos pesados.',
    imagem: require('./assets/images (3).jpg'),
  },
  {
    id: 4,
    nome: 'Protetor Auricular',
    descricao: 'Protetor auditivo tipo plug de silicone.',
    imagem: require('./assets/image(2,).jpg'),
  },
  {
    id: 5,
    nome: 'Óculos de Segurança',
    descricao: 'Óculos de proteção incolor com haste preta.',
    imagem: require('./assets/images (4).jpg'),
  },
  {
    id: 6,
    nome: 'Colete Refletivo',
    descricao: 'Colete de alta visibilidade para obras e vias.',
    imagem: require('./assets/images (9).jpg'),
  },
];

function EpiCard({ epi }) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.7}>
      <View style={styles.cardImageContainer}>
        <Image source={epi.imagem} style={styles.cardImage} />
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{epi.nome}</Text>
        <Text style={styles.cardDescription} numberOfLines={2}>{epi.descricao}</Text>
      </View>
      <Text style={styles.cardArrow}>›</Text>
    </TouchableOpacity>
  );
}

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <View style={styles.senaiLogoContainer}>
          <Text style={styles.senaiLogo}>SENAI</Text>
        </View>
      </View>

      <Text style={styles.pageTitle}>Catálogo de EPIs Disponíveis</Text>

      <ScrollView
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      >
        {epis.map((epi) => (
          <EpiCard key={epi.id} epi={epi} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 60,
    paddingBottom: 12,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  senaiLogoContainer: {
    backgroundColor: '#003087',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 4,
  },
  senaiLogo: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 2,
  },
  pageTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1C1C1E',
    textAlign: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  listContainer: {
    padding: 16,
    gap: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  cardImageContainer: {
    width: 64,
    height: 64,
    marginRight: 12,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardImage: {
    width: 64,
    height: 64,
    resizeMode: 'contain',
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 13,
    color: '#6C6C70',
    lineHeight: 18,
  },
  cardArrow: {
    fontSize: 22,
    color: '#C7C7CC',
    marginLeft: 8,
    fontWeight: '300',
  },
});